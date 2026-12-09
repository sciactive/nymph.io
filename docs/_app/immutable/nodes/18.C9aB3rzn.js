import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,Z as l,at as u,g as d,h as f,m as p,n as m,nt as h,ot as g,tt as _,y as v}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as y,t as b}from"../chunks/C_7nGMVz.js";import{t as x}from"../chunks/DuMvpDJF.js";var S=new Set([`$$slots`,`$$events`,`$$legacy`]),C=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">class</span> <span class="tok class_name">MyEntity</span> <span class="tok keyword">extends</span> <span class="tok class_name">Entity</span><span class="tok punctuation">&lt;</span><span class="tok type">MyEntityData</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">private</span> <span class="tok identifier">$skipAcWhenSaving</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok keyword">private</span> <span class="tok identifier">$skipAcWhenDeleting</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$save</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">tilmeld</span> <span class="tok operator">=</span> <span class="tok function">enforceTilmeld</span><span class="tok punctuation">(</span><span class="tok keyword">this</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok operator">!</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$skipAcWhenSaving</span> <span class="tok operator">&amp;&amp;</span> <span class="tok operator">!</span><span class="tok identifier">tilmeld</span><span class="tok punctuation">.</span><span class="tok function">gatekeeper</span><span class="tok punctuation">())</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok comment">// Only allow logged in users to save.</span></span>
<span class="l">      <span class="tok keyword">throw</span> <span class="tok keyword">new</span> <span class="tok class_name">HttpError</span><span class="tok punctuation">(</span><span class="tok string">&#39;You are not logged in.&#39;</span><span class="tok punctuation">,</span> <span class="tok number">401</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">    <span class="tok comment">// Notice the check of this.$skipAcWhenSaving above. That means that the</span></span>
<span class="l">    <span class="tok comment">// backend can create entities using \`$saveSkipAC\` without having a logged</span></span>
<span class="l">    <span class="tok comment">// in user.</span></span>
<span class="l"></span>
<span class="l">    <span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">await</span> <span class="tok keyword">super</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">/*</span></span>
<span class="l"><span class="tok comment">   * This should *never* be accessible on the client.</span></span>
<span class="l"><span class="tok comment">   */</span></span>
<span class="l">  <span class="tok keyword">public</span> <span class="tok keyword">async</span> <span class="tok function">$saveSkipAC</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$skipAcWhenSaving</span> <span class="tok operator">=</span> <span class="tok boolean">true</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">public</span> <span class="tok function">$tilmeldSaveSkipAC</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$skipAcWhenSaving</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$skipAcWhenSaving</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l">      <span class="tok keyword">return</span> <span class="tok boolean">true</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">/*</span></span>
<span class="l"><span class="tok comment">   * This should *never* be accessible on the client.</span></span>
<span class="l"><span class="tok comment">   */</span></span>
<span class="l">  <span class="tok keyword">public</span> <span class="tok keyword">async</span> <span class="tok function">$deleteSkipAC</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$skipAcWhenDeleting</span> <span class="tok operator">=</span> <span class="tok boolean">true</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$delete</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">public</span> <span class="tok function">$tilmeldDeleteSkipAC</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$skipAcWhenDeleting</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$skipAcWhenDeleting</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l">      <span class="tok keyword">return</span> <span class="tok boolean">true</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// ...</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),w=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">myNymph</span> <span class="tok operator">=</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">clone</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">myTilmeld</span> <span class="tok operator">=</span> <span class="tok function">enforceTilmeld</span><span class="tok punctuation">(</span><span class="tok identifier">myNymph</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">steve</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">myTilmeld</span><span class="tok punctuation">.</span><span class="tok identifier">User</span><span class="tok punctuation">.</span><span class="tok function">factoryUsername</span><span class="tok punctuation">(</span><span class="tok string">&#39;steve&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">steve</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">==</span> <span class="tok keyword">null</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok keyword">throw</span> <span class="tok keyword">new</span> <span class="tok class_name">Error</span><span class="tok punctuation">(</span><span class="tok string">&quot;Couldn&#39;t find Steve.&quot;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Perform these actions as Steve.</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">myTilmeld</span><span class="tok punctuation">.</span><span class="tok function">fillSession</span><span class="tok punctuation">(</span><span class="tok identifier">steve</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">MyTask</span> <span class="tok operator">=</span> <span class="tok identifier">myNymph</span><span class="tok punctuation">.</span><span class="tok function">getEntityClass</span><span class="tok punctuation">(</span><span class="tok identifier">Task</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">stevesTask</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">MyTask</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok identifier">stevesTask</span><span class="tok punctuation">.</span><span class="tok identifier">name</span> <span class="tok operator">=</span> <span class="tok string">&#39;Check out Nymph.js!&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok identifier">stevesTask</span><span class="tok punctuation">.</span><span class="tok identifier">done</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">stevesTask</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// All done doing things as Steve.</span></span>
<span class="l"><span class="tok identifier">myTilmeld</span><span class="tok punctuation">.</span><span class="tok function">clearSession</span><span class="tok punctuation">();</span></span></code></pre>`),T=e(`<!><p>Nymph with Tilmeld provides a secure method of controlling who can do what with entities.</p><p>This section presumes you understand the basic concept of user, groups, primary groups, and secondary groups. If you need a refresher, check out the Introduction chapter of this guide.</p><p>Access to an entity is defined with four levels, the members of the <code>TilmeldAccessLevels</code> enum.</p><ul><li><code>NO_ACCESS</code> - The user does not have any access to the entity. It will be unavailable to them completely.</li> <li><code>READ_ACCESS</code> - The user has read access to the entity. It will be returned in searches, and the user can see its data.</li> <li><code>WRITE_ACCESS</code> - The user has write access to the entity. It will be returned in searches, and the user can see and modify its data.</li> <li><code>FULL_ACCESS</code> - The user has full access to the entity. It will be returned in searches, and the user can see and modify its data, modify its access control levels and lists, and delete it.</li></ul><p>The following properties are defined on all entities other than users and groups themselves. (The checks for the <code>acRequest</code> option is shown as members of the <code>TilmeldAccessRequest</code> enum.)</p><!><ul><li><p><code>user</code> - a Tilmeld <code>User</code> entity</p><p>The user who owns the entity. This property is checked for <code>USER_OWNED</code> and <code>UNOWNED</code> requests.</p></li> <li><p><code>group</code> - a Tilmeld <code>Group</code> entity</p><p>The group who owns the entity. This property is checked for <code>PRIMARY_GROUP_OWNED</code>, <code>SECONDARY_GROUP_OWNED</code>, and <code>UNOWNED</code> requests.</p></li></ul><!><ul><li><p><code>acUser</code> - a <code>TilmeldAccessLevels</code> enum value</p><p>The level of access the user who owns the entity has to it. This property is checked for <code>USER_OWNED</code> requests.</p></li> <li><p><code>acGroup</code> - a <code>TilmeldAccessLevels</code> enum value</p><p>The level of access the group who owns the entity has to it. This property is checked for <code>PRIMARY_GROUP_OWNED</code> and <code>SECONDARY_GROUP_OWNED</code> requests.</p></li> <li><p><code>acOther</code> - a <code>TilmeldAccessLevels</code> enum value</p><p>The level of access all other users have to the entity. This property is checked for <code>OTHER_ACCESSIBLE</code> requests.</p></li></ul><!><ul><li><p><code>acRead</code> - an array of User or Group GUIDs</p><p>Users and groups listed here have read level access to the entity. This property is checked for <code>USER_ACCESSIBLE</code>, <code>PRIMARY_GROUP_ACCESSIBLE</code>, and <code>SECONDARY_GROUP_ACCESSIBLE</code> requests.</p></li> <li><p><code>acWrite</code> - an array of User or Group GUIDs</p><p>Users and groups listed here have write level access to the entity. This property is checked for <code>USER_ACCESSIBLE</code>, <code>PRIMARY_GROUP_ACCESSIBLE</code>, and <code>SECONDARY_GROUP_ACCESSIBLE</code> requests.</p></li> <li><p><code>acFull</code> - an array of User or Group GUIDs</p><p>Users and groups listed here have full access to the entity. This property is checked for <code>USER_ACCESSIBLE</code>, <code>PRIMARY_GROUP_ACCESSIBLE</code>, and <code>SECONDARY_GROUP_ACCESSIBLE</code> requests.</p></li></ul><!><p>When a new entity is saved:</p><ul><li><code>user</code> is set to the currently logged in user (<code>tilmeld.currentUser</code>)</li> <li><code>group</code> is set to the currently logged in user's primary group (<code>tilmeld.currentUser.group</code>)</li> <li><code>acUser</code> is set to <code>FULL_ACCESS</code></li> <li><code>acGroup</code> is set to <code>READ_ACCESS</code></li> <li><code>acOther</code> is set to <code>NO_ACCESS</code></li> <li><code>acRead</code> is set to an empty array</li> <li><code>acWrite</code> is set to an empty array</li> <li><code>acFull</code> is set to an empty array</li></ul><p>This entire process <strong><strong>only</strong></strong> happens if there is a currently logged in user, and the entity being saved is not a user or group. What this means is that if your app allows an anonymous user to create entities, those entities will have no access controls. They will be fully accessible to any user.</p><p>Each of these assignments also <strong><strong>only</strong></strong> happens if the property does not already have a non-null value. What this means is that you can assign a new entity a user/group owner, or different access controls before you save it.</p><!><p>Sometimes you need to access entities that the currently logged in user doesn't have access to. For that, you use the <code>skipAc</code> option on your query. (Don't worry, this option only works on the backend.) Entities will remember when they are retrieved using <code>skipAc</code>, and will awaken any sleeping references also using <code>skipAc</code>. You can tell an entity to start using <code>skipAc</code> with the <code>$useSkipAc</code> method (but be careful, any current sleeping references in its data still won't use <code>skipAc</code> unless you call <code>$clearCache</code> to reload them or call <code>$useSkipAc</code> on them too).</p><p>Tilmeld will check for <code>$tilmeldSaveSkipAC</code> and <code>$tilmeldDeleteSkipAC</code> methods before checking access controls on <code>$save</code> and <code>$delete</code> calls respectively. If these methods exist and return true, the access control checks will be skipped. Here is an example of how to define <code>$saveSkipAC</code> and <code>$deleteSkipAC</code> methods using this feature.</p><!><!><p>Sometimes you need to do something under a user's account (like migrate their data, create entities for them, perform cron actions, etc). For that, you can use the <code>fillSession</code> and <code>clearSession</code> methods on a cloned Nymph instance's Tilmeld. Unlike <code>login</code> and <code>logout</code>, <code>fillSession</code> and <code>clearSession</code> don't send auth token cookies.</p><!><!><p>First, access controls are not accepted from the client, so this section applies only to backend code that has modified the access control properties. This section also discusses checks that are skipped when using <code>$tilmeldSaveSkipAC</code>.</p><p>If an entity is not new (it currently has a GUID), and a user attempts to modify any of the access control properties, the following checks are performed.</p><ul><li>If the user does not have full access to the entity, an error is thrown.</li> <li>If they attempt to change the user ownership of an entity that was already owned by another user, an error is thrown.</li> <li>If they attempt to set user ownership of an unowned entity to any user other than themself, an error is thrown.</li> <li>If they attempt to set group ownership of the entity to any group that isn't their primary group or one of their secondary groups, an error is thrown.</li></ul><p>These checks are more of a last resort, since if you trip them, you probably have some sort of security vulnerability in your code. Users should not be able to cause changes to an entity that would trip these checks.</p><!><p>Other than the system, Tilmeld, and UID abilities, you are free to name your abilities whatever you want, but it is <strong><strong>highly advised</strong></strong> to use some sort of unique prefix for your abilities that won't cause collisions in the future. For example, if you're building an app named &quot;Kangroo&quot;, you should probably name all of your abilities with a &quot;kangroo/&quot; prefix.</p><p>Tilmeld's <code>gatekeeper</code> method uses a cache of abilities that is calculated when the session is filled, so if you modify the current user by adding/removing groups or abilities, the gatekeeper cache may become outdated for the rest of the session (generally the lifetime of one HTTP request).</p>`,1);function E(e,i){let a=p(i,S);b(e,f(()=>a,{children:(e,i)=>{var a=T(),o=s(a);y(o,{level:1,children:(e,t)=>{u();var i=n(`Access Controls`);r(e,i)},$$slots:{default:!0}});var c=t(o,6);y(c,{level:3,children:(e,t)=>{u();var i=n(`Ownership`);r(e,i)},$$slots:{default:!0}});var l=t(c,2);y(l,{level:3,children:(e,t)=>{u();var i=n(`Access Control Levels`);r(e,i)},$$slots:{default:!0}});var d=t(l,2);y(d,{level:3,children:(e,t)=>{u();var i=n(`Access Control Lists`);r(e,i)},$$slots:{default:!0}});var f=t(d,2);y(f,{level:2,children:(e,t)=>{u();var i=n(`Defaults`);r(e,i)},$$slots:{default:!0}});var p=t(f,5);y(p,{level:2,children:(e,t)=>{u();var i=n(`Skip Access Controls`);r(e,i)},$$slots:{default:!0}});var m=t(p,3);x(m,{lang:`ts`,code:`// ...

class MyEntity extends Entity<MyEntityData> {
  // ...

  private $skipAcWhenSaving = false;
  private $skipAcWhenDeleting = false;

  // ...

  async $save() {
    const tilmeld = enforceTilmeld(this);
    if (!this.$skipAcWhenSaving && !tilmeld.gatekeeper()) {
      // Only allow logged in users to save.
      throw new HttpError('You are not logged in.', 401);
    }

    // Notice the check of this.$skipAcWhenSaving above. That means that the
    // backend can create entities using \`$saveSkipAC\` without having a logged
    // in user.

    // ...

    await super.$save();
  }

  /*
   * This should *never* be accessible on the client.
   */
  public async $saveSkipAC() {
    this.$skipAcWhenSaving = true;
    await this.$save();
  }

  public $tilmeldSaveSkipAC() {
    if (this.$skipAcWhenSaving) {
      this.$skipAcWhenSaving = false;
      return true;
    }
    return false;
  }

  /*
   * This should *never* be accessible on the client.
   */
  public async $deleteSkipAC() {
    this.$skipAcWhenDeleting = true;
    await this.$delete();
  }

  public $tilmeldDeleteSkipAC() {
    if (this.$skipAcWhenDeleting) {
      this.$skipAcWhenDeleting = false;
      return true;
    }
    return false;
  }

  // ...
}`,children:(e,t)=>{var n=C();r(e,n)},$$slots:{default:!0}});var h=t(m);y(h,{level:2,children:(e,t)=>{u();var i=n(`Performing Actions as a User`);r(e,i)},$$slots:{default:!0}});var g=t(h,2);x(g,{lang:`ts`,code:`const myNymph = nymph.clone();
const myTilmeld = enforceTilmeld(myNymph);

const steve = await myTilmeld.User.factoryUsername('steve');

if (steve.guid == null) {
  throw new Error("Couldn't find Steve.");
}

// Perform these actions as Steve.
await myTilmeld.fillSession(steve);

const MyTask = myNymph.getEntityClass(Task);

const stevesTask = new MyTask();
stevesTask.name = 'Check out Nymph.js!';
stevesTask.done = false;
await stevesTask.$save();

// All done doing things as Steve.
myTilmeld.clearSession();`,children:(e,t)=>{var n=w();r(e,n)},$$slots:{default:!0}});var _=t(g);y(_,{level:2,children:(e,t)=>{u();var i=n(`Changing Access Controls`);r(e,i)},$$slots:{default:!0}});var v=t(_,5);y(v,{level:2,children:(e,t)=>{u();var i=n(`Gatekeeper and Abilities`);r(e,i)},$$slots:{default:!0}}),u(2),r(e,a)},$$slots:{default:!0}}))}var D=e(`<section><!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Client-Server Security</a> <a class="button" style="margin: .5em;">Next: Export and Import</a></section>`,1);function O(e,n){h(n,!1),d();var u=D();i(`mbs60f`,e=>{c(()=>{o.title=`Access Controls - User Guide - Nymph.js`})});var f=s(u);E(a(f),{}),g(f);var p=t(f,2),y=a(p),b=t(y,2);g(p),l((e,t)=>{v(y,`href`,e),v(b,`href`,t)},[()=>m(`user-guide/client-server-security/`),()=>m(`user-guide/export-and-import/`)]),r(e,u),_()}export{O as component};