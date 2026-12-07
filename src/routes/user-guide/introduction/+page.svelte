<svelte:head>
  <title>Introduction - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <header class="major">
    <h1 style="font-size: 3em;">Introduction</h1>
  </header>

  <p>
    Nymph.js is an application data framework for Node.js and the browser,
    written in TypeScript. Nymph data objects, called entities, are accessed
    just like plain objects. Nymph.js includes an Object Graph Persistence
    Layer, a REST server, a Publish/Subscribe server, and a user/group manager
    with authentication and access control.
  </p>

  <header class="major">
    <h2>Nymph</h2>
  </header>

  <p>
    Nymph.js provides a relational OGPL called Nymph. Data in Nymph is stored
    and manipulated in objects called <strong>entities</strong>. Entities can
    hold any kind of data that can be represented in JSON, as well as other
    entities (forming the object graph).
  </p>

  <p>
    Entities, like documents, are not strictly structured. Data of any type can
    be added and saved just by assigning it to a property on the entity and
    calling
    <code>$save</code>. This makes data manipulation and rapid prototyping in
    Nymph very easy. Then when you're ready to launch to production, you would
    use a validation library to enforce a schema for your entities.
    <a href="https://valibot.dev/" target="_blank" rel="noreferrer">Valibot</a>
    is what Nymph and Tilmeld use internally. You can do this in the
    <code>$save</code>
    method on your entities before calling
    <code>await super.$save();</code>. This means that during development, you
    don't need to worry about managing schemas at all, but you still get the
    benefit of strict schema checks in production.
  </p>

  <p>
    Unlike documents, entities can also hold their business logic. This is what
    differentiates Nymph from a document database or a document graph
    persistence layer. Entities can define methods to manipulate their data, and
    can even make that logic accessible directly from the client.
  </p>

  <p>
    All entities are given a globally unique identifier (GUID), which is a
    random, cryptographically secure, 12 byte integer, encoded in a 24
    character, lowercase HEX string. The first two bytes remain the same during
    each calendar week, in order to help with page cache hits. Since these are
    random and quite large, there should never be any two entities in any Nymph
    installation with the same GUIDs (unless that's done on purpose). Nymph also
    provides UIDs, which are sequential and can be used to number entities (or
    anything else).
  </p>

  <p>
    Using Nymph, nearly all of an app's business logic can be written on either
    the client side or the server side, since you interact with data the same
    way in each. Anything that relies on access control can be handled on the
    server side where Tilmeld, Nymph.js' optional user/group manager, provides
    access control.
  </p>

  <p>
    Entity relationships in Nymph are incredibly easy. When you save an entity
    in another entity's property, that relationship is saved in the database,
    and you can query for those kinds of relationships. When you pull out the
    parent entity from the database, the child entity is in a reference state
    called a "sleeping entity". When an entity is asleep, only its GUID is
    known. You can "awaken" the entity, which pulls all of its data from the
    database/server.
  </p>

  <header class="major">
    <h2>Tilmeld</h2>
  </header>

  <p>
    Nymph.js provides an optional User/Group manager called Tilmeld (the d is
    silent). Tilmeld handles permissions, authentication, and access controls
    and provides a security model similar to Unix filesystem permissions.
  </p>

  <p>
    Users and groups are Nymph entities in Tilmeld, and can be queried in Nymph
    just like any other entity. Nymph.js apps can optionally allow user
    registration through the client or can control user account creation through
    Tilmeld's provided setup app. Tilmeld also allows you to extend the
    registration process with any additional data, to allow for things like
    CAPTCHAs or invitation codes.
  </p>

  <p>
    Tilmeld supports two factor authentication (2FA) through TOTP tokens, and
    LDAP server authentication/synchronization.
  </p>

  <p>
    Every entity has a user owner, a group owner, access control levels, and
    access control lists. The access control levels determine what the user
    owner can do, what the group owner can do, and what anyone else can do with
    the entity. The access control lists can be used to give additional
    permissions to users and groups outside of the user and group owner.
  </p>

  <h3>Primary Groups</h3>

  <p>
    Users can have only one primary group. It becomes the group owner of any
    entities they create. By default, Tilmeld will create a new primary group
    for every user.
  </p>

  <h3>Secondary Groups</h3>

  <p>
    Secondary groups are used to grant users additional abilities or give access
    to entities they don't own.
  </p>

  <h3>Access Controls</h3>

  <p>
    Tilmeld filters all calls to Nymph to allow users to only see and modify the
    entities they have access to. When a user creates an entity, their user
    becomes the <code>user</code> property of that entity, and their primary
    group becomes the <code>group</code> property. By default, entites will allow
    read/write/delete access to their user, read access to their group, and no access
    to other users.
  </p>

  <p>
    In addition to the <code>user</code> and <code>group</code> properties,
    there are also <code>acFull</code>, <code>acWrite</code>, and
    <code>acRead</code> properties on entities that can grant other users and groups
    permission to the entity. (These are the access control lists mentioned above.)
  </p>

  <h3>Abilities</h3>

  <p>
    Abilities can be granted to users and/or their groups. When you call
    <code>$gatekeeper</code>, it will check for the given ability.
  </p>

  <h3>Generated Primary Groups</h3>

  <p>
    Tilmeld, by default, is configured to generate a primary group for every new
    user with the same groupname as their username and the same name. When the
    user is changed, that information is propagated to the group.
  </p>

  <header class="major">
    <h2>PubSub</h2>
  </header>

  <p>
    Nymph.js includes an optional publish/subscribe server called PubSub. PubSub
    can notify connected clients of changes to entities and queries. The
    Nymph.js client makes working with PubSub incredibly easy.
  </p>

  <p>
    On the client, you can subscribe to an entity, a query, or a UID. When you
    subscribe to an entity or a UID, you will be notified (through a callback)
    any time the entity/UID is changed or deleted on the server. When you
    subscribe to a query, you will be notified (also through a callback) any
    time a matching entity is created, is changed, is deleted, or no longer
    matches the query. PubSub client also provides functions to keep arrays of
    entities in sync with updates from the server.
  </p>

  <p>
    PubSub makes creating real time, collaborative, and reactive apps incredibly
    easy.
  </p>

  <header class="major">
    <h2>API Docs</h2>
  </header>

  <p>
    If you want to really dive deep into Nymph.js, you can also browse the <a
      href="/api/latest/"
      rel="external">API docs</a
    >, which covers every part of Nymph.js' API.
  </p>

  <p>
    You now know the basics of how data is managed in a Nymph.js application.
    When you're ready to start getting into the details, move to the next
    section.
  </p>
</section>

<section class="page-steps">
  <span></span>
  <a
    href={resolve('user-guide/creating-entities/')}
    class="button"
    style="margin: .5em;">Next: Creating Entities</a
  >
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
</script>
